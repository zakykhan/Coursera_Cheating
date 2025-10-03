package org.coursera.store

import scala.collection.mutable

import org.coursera.Course
import org.coursera.CourseId

class CourseStore {

  private val COURSES = mutable.Map[CourseId, Course](
    CourseId("course1") -> Course(name = "first",
                                  description = "description",
                                  content = Map.empty,
                                  isFree = false)
  )

  def byCourseId(id: CourseId): Course = {
    COURSES(id)
  }

  def create(id: CourseId, course: Course): Unit = {
    COURSES(id) = course
  }
}
