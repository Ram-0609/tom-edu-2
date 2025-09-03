
import { db } from './firebase';
import { collection, getDocs, doc, getDoc, addDoc, updateDoc, deleteDoc, query, where } from 'firebase/firestore';
import type { Course } from '@/app/admin/courses/course-form';
import type { ServiceCategory } from '@/app/admin/services/service-form';
import type { BlogPost } from '@/app/admin/blog/blog-post-form';

// Courses
export const getCourses = async (): Promise<Course[]> => {
    const coursesCol = collection(db, 'courses');
    const courseSnapshot = await getDocs(coursesCol);
    return courseSnapshot.docs.map(doc => ({ ...doc.data(), name: doc.id } as Course));
};

export const addCourse = async (course: Omit<Course, 'name'>, name: string) => {
    return await addDoc(collection(db, 'courses'), { ...course, name });
};

export const updateCourse = async (name: string, course: Partial<Course>) => {
    const courseRef = doc(db, 'courses', name);
    return await updateDoc(courseRef, course);
};

export const deleteCourse = async (name: string) => {
    const courseRef = doc(db, 'courses', name);
    return await deleteDoc(courseRef);
};


// Services
export const getServices = async (): Promise<ServiceCategory[]> => {
    const servicesCol = collection(db, 'services');
    const serviceSnapshot = await getDocs(servicesCol);
    return serviceSnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as ServiceCategory));
};

export const updateServiceCategory = async (id: string, category: Partial<ServiceCategory>) => {
    const serviceRef = doc(db, 'services', id);
    return await updateDoc(serviceRef, category);
};

// Blog Posts
export const getBlogPosts = async (): Promise<BlogPost[]> => {
    const blogCol = collection(db, 'blog');
    const blogSnapshot = await getDocs(blogCol);
    return blogSnapshot.docs.map(doc => ({ ...doc.data(), slug: doc.id } as BlogPost));
};

export const getBlogPost = async (slug: string): Promise<BlogPost | null> => {
    const docRef = doc(db, "blog", slug);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
        return { ...docSnap.data(), slug: docSnap.id } as BlogPost;
    } else {
        return null;
    }
}

export const addBlogPost = async (post: Omit<BlogPost, 'slug'>, slug: string) => {
    const blogPostRef = doc(db, "blog", slug);
    const postWithSlug = {...post, slug};
    await addDoc(collection(db, 'blog'), postWithSlug);
    return postWithSlug;
};

export const updateBlogPost = async (slug: string, post: Partial<BlogPost>) => {
    const blogRef = doc(db, 'blog', slug);
    return await updateDoc(blogRef, post);
};


export const deleteBlogPost = async (slug: string) => {
    const blogRef = doc(db, 'blog', slug);
    return await deleteDoc(blogRef);
};
