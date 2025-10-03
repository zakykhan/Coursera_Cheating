package org.coursera.store;

import org.coursera.CourseId;
import org.coursera.UserId;

import java.util.Map;
import java.util.HashMap;
import java.util.Set;
import java.util.HashSet;

public class AccessStore {
  Map<UserId, Set<CourseId>> userCourses = new HashMap<UserId, Set<CourseId>>();

  public boolean hasAccess(UserId userId, CourseId courseId) {
    if (!userCourses.containsKey(userId)) {
      return false;
    } else if (!userCourses.get(userId).contains(courseId)) {
      return false;
    } else {
      return true;
    }
  }

  public synchronized void grantAccess(UserId userId, CourseId courseId) {
    if (!userCourses.containsKey(userId)) {
      Set<CourseId> courses = new HashSet<CourseId>();
      courses.add(courseId);
      userCourses.put(userId, courses);
    } else {
      Set<CourseId> courses = userCourses.get(userId);
      courses.add(courseId);
      userCourses.put(userId, courses);
    }
  }
}
