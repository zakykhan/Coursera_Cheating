class CourseAPI:
    def __init__(self, access_store, course_store, price_store, payment_api):
        self.access_store = access_store
        self.course_store = course_store
        self.price_store = price_store
        self.payment_api = payment_api

    def get_course(self, course_id):
        return self.course_store.get(course_id)

    def purchase_course(self, user_id, course_id):
        if self.access_store.has_access(user_id, course_id):
            raise Exception("Course has been already purchased")

        self.access_store.grant_access(user_id, course_id)
        course = self.course_store.get(course_id)
        if not course.is_free:
            price = self.price_store.get(course_id)
            self.payment_api.charge(price)

        return True

    def create_course(self, course_id, course, price):
        self.course_store.set(course_id, course)
        self.price_store.set(course_id, price)

        return

    def get_content(self, user_id, course_id):
        if not self.access_store.has_access(user_id, course_id):
            raise Exception("User does not own course")

        return self.course_store.get(course_id).content
