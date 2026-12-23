package com.finance.tracker.controller;

import com.finance.tracker.model.Budget;
import com.finance.tracker.repository.BudgetRepository;
import com.finance.tracker.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@RestController
@RequestMapping("/api/budgets")
public class BudgetController {
  private final BudgetRepository repo;
  private final UserRepository users;

  public BudgetController(BudgetRepository r, UserRepository u) {
    repo = r;
    users = u;
  }

  private String uid(Authentication a) {
    return users.findByEmail(a.getName()).orElseThrow().getId();
  }

  @GetMapping
  public List<Budget> all(Authentication a) {
    return repo.findByUserId(uid(a));
  }

  @PostMapping
  public Budget create(@RequestBody Budget b, Authentication a) {
    if (b.getAmount() <= 0 || b.getCategory() == null || b.getMonth() == null)
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Category, month and positive amount are required");
    b.setId(null);
    b.setUserId(uid(a));
    return repo.save(b);
  }

  @DeleteMapping("/{id}")
  public void delete(@PathVariable String id, Authentication a) {
    Budget b = repo.findByIdAndUserId(id, uid(a)).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    repo.delete(b);
  }
}
