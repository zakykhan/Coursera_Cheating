package org.coursera.store;

import org.coursera.CourseId;

import java.util.Map;
import java.util.HashMap;

public class PriceStore {
  Map<CourseId, Double> coursePrices = new HashMap<CourseId, Double>();

  public void set(CourseId courseId, Double price) {
    coursePrices.put(courseId, price);
  }

  public Double get(CourseId courseId) {
    return coursePrices.get(courseId);
  }
}
