import { toast } from "react-toastify";

const getStoreGadget = () => {
  const storedGadgetSTR = localStorage.getItem("amrcurt");
  if (storedGadgetSTR) {
    const storedGadgetData = JSON.parse(storedGadgetSTR);
    return storedGadgetData;
  } else {
    return [];
  }
};
const addToStoredDB = (id) => {
  const storedGadgetData = getStoreGadget();
  if (storedGadgetData.includes(id)) {
    toast.warning("Already Added to Cart");
  } else {
    storedGadgetData.push(id);
    const data = JSON.stringify(storedGadgetData);
    localStorage.setItem("amrcurt", data);
    window.dispatchEvent(new Event("cartUpdated"));
    toast.success("Successful! You have Added to Cart");
  }
};
const removeFromStore = (id) => {
  const storedGadgetData = getStoreGadget();

  const updatedData = storedGadgetData.filter(
    (itemId) => parseInt(itemId) !== parseInt(id),
  );

  localStorage.setItem("amrcurt", JSON.stringify(updatedData));
  window.dispatchEvent(new Event("cartUpdated"));
  toast.error("Removed from Cart");
};
const clearCart = () => {
  localStorage.removeItem("amrcurt");
  window.dispatchEvent(new Event("cartUpdated"));
};

export { addToStoredDB, getStoreGadget, removeFromStore, clearCart };

const getStoreGadgetWishList = () => {
  const storedGadgetSTR = localStorage.getItem("wishList");
  if (storedGadgetSTR) {
    const storedGadgetData = JSON.parse(storedGadgetSTR);
    return storedGadgetData;
  } else {
    return [];
  }
};
const addToStoredDBWishList = (id) => {
  const storedGadgetData = getStoreGadgetWishList();
  if (storedGadgetData.includes(id)) {
    toast.warning("Already Added to Wish List");
  } else {
    storedGadgetData.push(id);
    const data = JSON.stringify(storedGadgetData);
    localStorage.setItem("wishList", data);
    window.dispatchEvent(new Event("cartUpdated"));
    toast.success("Successful! You have Added to Wish List");
  }
};
const removeFromWishList = (id) => {
  const storedGadgetData = getStoreGadgetWishList();

  const updatedData = storedGadgetData.filter(
    (itemId) => parseInt(itemId) !== parseInt(id),
  );

  localStorage.setItem("wishList", JSON.stringify(updatedData));
  window.dispatchEvent(new Event("cartUpdated"));
  toast.error("Item removed from wishlist");
};
export { addToStoredDBWishList, getStoreGadgetWishList, removeFromWishList };
