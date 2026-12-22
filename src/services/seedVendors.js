import { auth, db } from "../firebase.js";
import { collection, doc, getDoc, writeBatch } from "firebase/firestore";

export async function seedVendors() {
  const currentUser = auth.currentUser;

  if (!currentUser) {
    throw new Error("Please login first.");
  }

  // Verify admin role
  const userRef = doc(db, "users", currentUser.uid);
  const userSnap = await getDoc(userRef);

  if (!userSnap.exists() || userSnap.data().role !== "admin") {
    throw new Error("Only admins can seed vendors.");
  }

  // Load vendor data
  const response = await fetch("/api/vendors.json");

  if (!response.ok) {
    throw new Error("Failed to load vendors.json");
  }

  const vendors = await response.json();

  const batch = writeBatch(db);

  for (const vendor of vendors) {
    const { menu, ...vendorData } = vendor;

    // Create vendor document
    const vendorRef = doc(db, "vendors", vendor.id);
    batch.set(vendorRef, vendorData);

    // Create menu subcollection
    for (const item of menu || []) {
      const menuRef = doc(
        collection(db, "vendors", vendor.id, "menu"),
        item.id,
      );

      batch.set(menuRef, item);
    }
  }

  await batch.commit();

  return vendors.length;
}
