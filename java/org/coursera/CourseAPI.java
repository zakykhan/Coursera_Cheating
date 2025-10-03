package org.coursera;

import org.coursera.store.AccessStore;
import org.coursera.store.CourseStore;
import org.coursera.store.PriceStore;

public class CourseAPI {

  private CourseStore courseStore;
  private PriceStore priceStore;
  private AccessStore accessStore;
  private PaymentAPI paymentAPI;

  public CourseAPI(
      CourseStore courseStore,
      PriceStore priceStore,
      AccessStore accessStore,
      PaymentAPI paymentAPI) {
    this.courseStore = courseStore;
    this.priceStore = priceStore;
    this.accessStore = accessStore;
    this.paymentAPI = paymentAPI;
  }

  public Course byCourseId(CourseId courseId) {
    return this.courseStore.get(courseId);
  }

  public Boolean purchaseCourse(UserId userId, CourseId courseId) {
    if (this.accessStore.hasAccess(userId, courseId)) {
      throw new RuntimeException("Course has already been purchased by user.");
    }

    this.accessStore.grantAccess(userId, courseId);
    Course course = courseStore.get(courseId);
    if (!course.isFree) {
        Double price = this.priceStore.get(courseId);
        this.paymentAPI.charge(price);
    }

    return true;
  }

  public void createCourse(CourseId courseId, Course course, Double price) {
    this.courseStore.set(courseId, course);
    this.priceStore.set(courseId, price);
  }

  public String getContent(UserId userId, CourseId courseId) {
    if (!this.accessStore.hasAccess(userId, courseId)) {
      throw new RuntimeException("User has no access in this course.");
    }

    return this.courseStore.get(courseId).content;
  }
}
