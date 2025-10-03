package org.coursera

case class Course(name: String,
                  description: String,
                  content: Map[String, String],
                  isFree: Boolean)
