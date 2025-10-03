/* @ts-expect-error mocked imports */
import { AccessStore, CourseStore, PriceStore, PaymentAPI } from 'stores';

import type { Course } from './Models';

export class CourseAPI {
    getCourse(courseId: string) {
        return CourseStore.get(courseId);
    }

    getCoursePrice(courseId: string) {
        return PriceStore.get(courseId);
    }

    purchaseCourse(userId: string, courseId: string) {
        if (AccessStore.hasAccess(userId, courseId)) {
            throw 'Course has already been purchased.';
        }

        AccessStore.grantAccess(userId, courseId);
        let course = CourseStore.get(courseId);

        if (!course.isFree) {
            let price = PriceStore.get(courseId);
            PaymentAPI.charge(userId, price);
        }

        return true;
    }

    createCourse(courseId: string, course: Course, price: number) {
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
