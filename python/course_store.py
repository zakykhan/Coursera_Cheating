class CourseStore:
    def __init__(self):
        self.courses = {}

    def get(self, course_id):
        return self.courses[course_id.id]

    def set(self, course_id, course):
        self.courses[course_id.id] = course
        return
