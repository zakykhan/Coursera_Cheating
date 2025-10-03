package org.coursera.store;

import org.coursera.Course;
import org.coursera.CourseId;

import java.util.Map;
import java.util.HashMap;

public class CourseStore {
  Map<CourseId, Course> courseData = new HashMap<CourseId, Course>();

  public Course get(CourseId id) {
    return courseData.get(id);
  }

  public void set(CourseId id, Course course) {
    courseData.put(id, course);
  }
}
