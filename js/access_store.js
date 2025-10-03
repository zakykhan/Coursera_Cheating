class AccessStore {
    constructor() {
        this.accessMap = {};
    }

    hasAccess(userId, courseId) {
        if (userId in this.accessMap) {
            return this.accessMap[userId].includes(courseId);
        } else {
            return false;
        }
    }

    grantAccess(userId, courseId) {
        if (userId in this.accessMap) {
            this.accessMap[userId] = [courseId, ...this.accessMap[userId]];
        } else {
            this.accessMap[userId] = [courseId];
        }
    }
}