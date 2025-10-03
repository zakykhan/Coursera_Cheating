package org.coursera

import org.coursera.store.AccessStore
import org.coursera.store.CourseStore
import org.coursera.store.PriceStore

class CourseAPI(courseStore: CourseStore,
                priceStore: PriceStore,
                accessStore: AccessStore,
                paymentAPI: PaymentAPI) {

  def byCourseId(courseId: CourseId): Course = {
    courseStore.byCourseId(courseId)
  }

  def purchaseCourse(userId: UserId, courseId: CourseId): Boolean = {

    if (accessStore.hasAccess(userId, courseId)) {
      throw new RuntimeException(
        s"Course $courseId already purchased by $userId!")
    }

    accessStore.grantAccess(userId, courseId)

    val course = courseStore.byCourseId(courseId)
    if (!course.isFree) {
      val price = priceStore.getPrice(courseId)
      paymentAPI.charge(price)
    }
    true
  }

  def createCourse(courseId: CourseId, course: Course, price: Double): Unit = {
    courseStore.create(courseId, course)
    priceStore.addPrice(courseId, price)
    println(s"Course with id: $courseId, and price $price created!")
  }

  def getContent(userId: UserId, courseId: CourseId): Map[String, String] = {
    if (!accessStore.hasAccess(userId, courseId)) {
      throw new RuntimeException(
        s"User $userId cannot access the content in course with id $courseId")
    }

    courseStore.byCourseId(courseId).content
  }
}
