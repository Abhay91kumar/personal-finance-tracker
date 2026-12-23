package com.finance.tracker.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDate;

@Document(collection = "transactions")
public class Transaction {
  @Id
  private String id;
  private String userId, title, type, category, note;
  private double amount;
  private LocalDate date;

  public Transaction() {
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

  public String getTitle() {
    return title;
  }

  public void setTitle(String v) {
    title = v;
  }

  public String getType() {
    return type;
  }

  public void setType(String v) {
    type = v;
  }

  public String getCategory() {
    return category;
  }

  public void setCategory(String v) {
    category = v;
  }

  public String getNote() {
    return note;
  }

  public void setNote(String v) {
    note = v;
  }

  public double getAmount() {
    return amount;
  }

  public void setAmount(double v) {
    amount = v;
  }

  public LocalDate getDate() {
    return date;
  }

  public void setDate(LocalDate v) {
    date = v;
  }
}
