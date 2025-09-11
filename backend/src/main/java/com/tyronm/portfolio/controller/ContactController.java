package com.tyronm.portfolio.controller;

import com.tyronm.portfolio.model.ContactMessage;
import com.tyronm.portfolio.repository.ContactRepository;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "*")
public class ContactController {

    private final ContactRepository repo;

    public ContactController(ContactRepository repo) {
        this.repo = repo;
    }

    @PostMapping
    public ContactMessage create(@RequestBody ContactMessage message) {
        message.setSubmittedAt(LocalDateTime.now().toString());
        return repo.save(message);
    }

    @GetMapping
    public List<ContactMessage> getAll() {
        return repo.findAll();
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        repo.deleteById(id);
    }
}
