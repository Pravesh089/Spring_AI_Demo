package com.pm.Spring_ai_demo.controller;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import reactor.core.publisher.Flux;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

import org.springframework.ai.chat.messages.AssistantMessage;
import org.springframework.ai.chat.messages.Message;
import org.springframework.ai.chat.messages.UserMessage;

@RestController
public class ChatController {

    private final ChatClient chatClient;
    private final Map<String, List<Message>> conversationHistory = new ConcurrentHashMap<>();

    public ChatController(ChatClient.Builder builder) {
        this.chatClient = builder.build();
    }

    @GetMapping("/generate")
    public Flux<String> generate(@RequestParam(value = "message", defaultValue = "Tell me a joke") String message,
                                 @RequestParam(value = "chatId", defaultValue = "default") String chatId) {
        
        List<Message> history = conversationHistory.getOrDefault(chatId, new ArrayList<>());
        
        StringBuilder contentBuilder = new StringBuilder();
        
        return chatClient.prompt()
                .messages(history)
                .user(message)
                .stream()
                .content()
                .doOnNext(contentBuilder::append)
                .doOnComplete(() -> {
                    // Update history after streaming is done
                    List<Message> updatedHistory = conversationHistory.getOrDefault(chatId, new ArrayList<>());
                    updatedHistory.add(new UserMessage(message));
                    updatedHistory.add(new AssistantMessage(contentBuilder.toString()));
                    conversationHistory.put(chatId, updatedHistory);
                    System.out.println("Conversation " + chatId + " updated. History size: " + updatedHistory.size());
                });
    }
}



