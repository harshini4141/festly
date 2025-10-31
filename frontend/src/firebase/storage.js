import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { storage } from './config';

// Upload image
export const uploadImage = async (userId, file, folder = 'portfolio') => {
  try {
    // Validate file type
    if (!file.type.match('image/.*')) {
      return { success: false, error: 'File must be an image' };
    }
    
    // Validate file size (2MB limit)
    if (file.size > 2 * 1024 * 1024) {
      return { success: false, error: 'File size must be less than 2MB' };
    }
    
    const fileName = `${Date.now()}_${file.name}`;
    const storageRef = ref(storage, `${folder}/${userId}/${fileName}`);
    
    await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(storageRef);
    
    return { success: true, url: downloadURL, fileName };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Delete image by URL
export const deleteImage = async (imageUrl) => {
  try {
    const imageRef = ref(storage, imageUrl);
    await deleteObject(imageRef);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Upload multiple images
export const uploadMultipleImages = async (userId, files, folder = 'portfolio') => {
  try {
    const uploadPromises = Array.from(files).map(file => uploadImage(userId, file, folder));
    const results = await Promise.all(uploadPromises);
    
    const successful = results.filter(r => r.success);
    const failed = results.filter(r => !r.success);
    
    return {
      success: failed.length === 0,
      successful,
      failed,
      message: `${successful.length} uploaded, ${failed.length} failed`
    };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
