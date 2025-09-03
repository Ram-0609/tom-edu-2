
import { db } from './firebase';
import { collection, getDocs, doc, getDoc, setDoc } from 'firebase/firestore';

// A simple function to fetch a document, demonstrating Firestore integration.
// This is a placeholder and should be expanded based on your needs.
export const getPageContent = async (page: string) => {
    const docRef = doc(db, "pages", page);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
        return docSnap.data();
    } else {
        // Handle the case where the document does not exist.
        console.log("No such document!");
        return null;
    }
};
