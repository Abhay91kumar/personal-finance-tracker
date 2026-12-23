package com.finance.tracker.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "budgets")
public class Budget {
  @Id
  private String id;
  private String userId, category, month;
  private double amount;

  public Budget() {
  }

  public String getId() {
    return id;
  }

  public void setId(String v) {
    id = v;
  }

  public String getUserId() {
    return userId;
  }

  public void setUserId(String v) {
    userId = v;
  }

  public String getCategory() {
    return category;
  }

  public void setCategory(String v) {
    category = v;
  }

  public String getMonth() {
    return month;
  }

  public void setMonth(String v) {
    month = v;
  }

  public double getAmount() {
    return amount;
  }

  public void setAmount(double v) {
    amount = v;
  }
}
