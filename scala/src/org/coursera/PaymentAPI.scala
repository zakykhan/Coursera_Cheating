package org.coursera

class PaymentAPI {
  def charge(amount: Double): Unit = {
    println(s"Charged $amount by contacting external payment gateway!")
  }
}
