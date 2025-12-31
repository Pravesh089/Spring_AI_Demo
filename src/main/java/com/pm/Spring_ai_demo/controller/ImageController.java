package com.pm.Spring_ai_demo.controller;

import org.springframework.ai.image.ImageModel;
import org.springframework.ai.image.ImagePrompt;
import org.springframework.ai.image.ImageResponse;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ImageController {

    private final ImageModel imageModel;

    public ImageController(@Qualifier("stabilityAiImageModel") ImageModel imageModel) {
        this.imageModel = imageModel;
    }

    @GetMapping("/image")
    public ResponseEntity<String> generateImage(@RequestParam(value = "prompt") String prompt) {
        try {
            ImageResponse response = imageModel.call(new ImagePrompt(prompt));
            String url = response.getResult().getOutput().getUrl();
            
            if (url != null && !url.trim().isEmpty()) {
                return ResponseEntity.ok(url);
            }
            
            String b64 = response.getResult().getOutput().getB64Json();
            if (b64 != null && !b64.trim().isEmpty()) {
                return ResponseEntity.ok("data:image/png;base64," + b64);
            }
            
            return ResponseEntity.status(500).body("No image data received from Stability AI");
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error generating image: " + e.getMessage());
        }
    }
}
