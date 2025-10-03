class AccessStore:
    def __init__(self):
        self.access = []

    def has_access(self, user_id, course_id):
        return (user_id.id, course_id.id) in self.access

    def grant_access(self, user_id, course_id):
        self.access.append((user_id.id, course_id.id))
        return
