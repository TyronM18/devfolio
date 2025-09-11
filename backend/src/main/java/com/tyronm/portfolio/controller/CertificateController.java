package com.tyronm.portfolio.controller;

import com.tyronm.portfolio.model.Certificate;
import com.tyronm.portfolio.repository.CertificateRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/certificates")
@CrossOrigin(origins = "*") // allow frontend access
public class CertificateController {

    private final CertificateRepository repo;

    public CertificateController(CertificateRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Certificate> getAll() {
        return repo.findAll();
    }

    @PostMapping
    public Certificate create(@RequestBody Certificate certificate) {
        return repo.save(certificate);
    }

    @PutMapping("/{id}")
    public Certificate update(@PathVariable Long id, @RequestBody Certificate certificate) {
        certificate.setId(id);
        return repo.save(certificate);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        repo.deleteById(id);
    }
}
