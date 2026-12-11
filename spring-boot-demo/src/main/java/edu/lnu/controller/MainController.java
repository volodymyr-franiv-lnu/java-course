package edu.lnu.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class MainController {

    @GetMapping("/hello")
    public HelloResponse hello() {
        return new HelloResponse("Hello from LNU");
    }

    public record HelloResponse(String message) {
    }
}
