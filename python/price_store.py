class PriceStore:
    def __init__(self):
        self.prices = {}

    def set(self, course_id, price):
        self.prices[course_id] = price

    def get(self, course_id):
        return self.prices[course_id]
