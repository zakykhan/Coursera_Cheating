package org.coursera;

public class Course {
  public String name;
  public String description;
  public String content;
  public Boolean isFree;

  public Course(String name, String description, String content, Boolean isFree) {
    this.name = name;
    this.description = description;
    this.content = content;
    this.isFree = isFree;
  }
}
