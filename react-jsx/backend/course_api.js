import { AccessStore, CourseStore, PriceStore, PaymentAPI } from "stores"

class CourseAPI {
    getCourse(courseId) {
        return CourseStore.get(courseId);
    }

    getCoursePrice(courseId) {
        return PriceStore.get(courseId);
    }

    purchaseCourse(userId, courseId) {
        if (AccessStore.hasAccess(userId, courseId)) {
            throw 'Course has already been purchased.';
        }

        this.accessStore.grantAccess(userId, courseId);
        let course = CourseStore.get(courseId);

        if (!course.isFree) {
            let price = PriceStore.get(courseId);
            PaymentAPI.charge(userId, price);
        }

        return true;
    }

    createCourse(courseId, course, price) {
        CourseStore.set(courseId, course);
        PriceStore.set(courseId, price);
    }

    getContent(userId, courseId) {
        if (!AccessStore.hasAccess(userId, courseId)) {
            throw 'User does not have access';
        } else {
            return CourseStore.get(courseId).content;
        }
    }
}