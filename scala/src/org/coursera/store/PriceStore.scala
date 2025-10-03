package org.coursera.store

import scala.collection.mutable

import org.coursera.CourseId

class PriceStore {
  private val PRICES = mutable.Map[CourseId, Double](
    CourseId("course1") -> 50.00
  )

  def addPrice(courseId: CourseId, price: Double): Unit = {
    PRICES(courseId) = price
  }

  def getPrice(courseId: CourseId): Double = {
    PRICES(courseId)
  }

}
