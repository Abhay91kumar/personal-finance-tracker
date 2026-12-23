package com.finance.tracker.controller;

import com.finance.tracker.model.Transaction;
import com.finance.tracker.repository.TransactionRepository;
import com.finance.tracker.repository.UserRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {
  private final TransactionRepository repo;
  private final UserRepository users;

  public TransactionController(TransactionRepository r, UserRepository u) {
    repo = r;
    users = u;
  }

  @GetMapping
  public List<Transaction> all(Authentication a) {
    String uid = userId(a);
    return repo.findByUserIdOrderByDateDesc(uid);
  }

  @PostMapping
  public Transaction create(@Valid @RequestBody Transaction t, Authentication a) {
    validate(t);
    t.setId(null);
    t.setUserId(userId(a));
    return repo.save(t);
  }

  @PutMapping("/{id}")
  public Transaction update(@PathVariable String id, @Valid @RequestBody Transaction input, Authentication a) {
    validate(input);
    Transaction t = repo.findByIdAndUserId(id, userId(a))
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    t.setTitle(input.getTitle());
    t.setAmount(input.getAmount());
    t.setType(input.getType());
    t.setCategory(input.getCategory());
    t.setDate(input.getDate());
    t.setNote(input.getNote());
    return repo.save(t);
  }

  @DeleteMapping("/{id}")
  public void delete(@PathVariable String id, Authentication a) {
    Transaction t = repo.findByIdAndUserId(id, userId(a))
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    repo.delete(t);
  }

  private String userId(Authentication a) {
    return users.findByEmail(a.getName()).orElseThrow().getId();
  }

  private void validate(Transaction t) {
    if (t.getTitle() == null || t.getTitle().isBlank() || t.getAmount() <= 0 || t.getDate() == null
        || !("INCOME".equals(t.getType()) || "EXPENSE".equals(t.getType())))
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
          "Valid title, positive amount, date and type are required");
  }
}
