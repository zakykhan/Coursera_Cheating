package org.coursera.store

import org.coursera.CourseId

import scala.collection.mutable
import org.coursera.UserId

class AccessStore {
  private val CURRENT_ACCESS_STATE = mutable.Map[(UserId, CourseId), Boolean](
    (UserId(1), CourseId("course")) -> true
  )

  def hasAccess(userId: UserId, courseId: CourseId): Boolean = {
    CURRENT_ACCESS_STATE((userId, courseId))
  }

  def grantAccess(userId: UserId, courseId: CourseId): Unit = {
    CURRENT_ACCESS_STATE((userId, courseId)) = true
  }

}
