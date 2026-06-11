package com.example.demo;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.Map;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin(origins = "*")
public class AiAssistantController {

    @PostMapping("/chat")
    public ResponseEntity<?> getAiResponse(@RequestBody Map<String, String> request) {
        String userMessage = request.get("message").toLowerCase();
        String aiReply = "";

        if (userMessage.contains("bonsai") || userMessage.contains("tree")) {
            aiReply = "🌿 Bonsai trees are our specialty! I recommend looking at our premium architectural Bonsai section. They require indirect sunlight and watering once the topsoil feels dry.";
        } else if (userMessage.contains("seed") || userMessage.contains("grow")) {
            aiReply = "🌱 For beginners, our organic non-GMO seeds are perfect. They come with automated smart gadget guidelines to guarantee a high germination rate!";
        } else if (userMessage.contains("smart") || userMessage.contains("gadget") || userMessage.contains("iot")) {
            aiReply = "🤖 Check out our Smart Gadgets category! We have automated water sensors and light regulators that sync up with your home setup perfectly.";
        } else if (userMessage.contains("hello") || userMessage.contains("hi")) {
            aiReply = "👋 Hello plant lover! Welcome to the GreenTech AI Assistant. How can I help you pick the perfect sapling, seed, or smart gardening tool today?";
        } else {
            aiReply = "✨ That sounds wonderful! To get the absolute best setup, I suggest exploring our dynamic filtering sidebars in the Shop Catalog to match your specific criteria.";
        }

        return ResponseEntity.ok(Map.of("reply", aiReply));
    }
}