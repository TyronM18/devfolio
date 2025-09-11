package com.tyronm.portfolio.repository;

import com.tyronm.portfolio.model.Certificate;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CertificateRepository extends JpaRepository<Certificate, Long> {
}
