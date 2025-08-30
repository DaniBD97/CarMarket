import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { storage } from './../../../../configs/firebaseConfig';
import React, { useEffect, useState } from 'react';
import { IoMdCloseCircle } from "react-icons/io";
import { db } from './../../../../configs';
import { CarImages } from './../../../../configs/schema';
import { eq } from 'drizzle-orm';
import { toast } from 'sonner';

function UploadImages({ triggerUploadImages, setLoader, carInfo, mode, onUploadComplete }) {
  const [selectedFileList, setSelectedFileList] = useState([]);
  const [editCarImage, setEditCarImage] = useState([]);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (mode === 'edit' && carInfo?.images) {
      const imageUrls = carInfo.images.map(image => image?.imageUrl);
      setEditCarImage(imageUrls);
    }
  }, [mode, carInfo]);

  useEffect(() => {
    const handleUpload = async () => {
      if (triggerUploadImages && selectedFileList.length > 0 && !uploading) {
        await UploadImagesToServer();
      }
    };

    handleUpload();
  }, [triggerUploadImages]);

  const onFileSelected = (e) => {
    const files = Array.from(e.target.files);
    setSelectedFileList((prev) => [...prev, ...files]);
  };

  const onImageRemove = (image) => {
    const result = selectedFileList.filter((item) => item !== image);
    setSelectedFileList(result);
  };

  const onImageRemoveDB = async (image, index) => {
    try {
      await db.delete(CarImages)
        .where(eq(CarImages.id, carInfo?.images[index].id))
        .returning({ id: CarImages.id });
      
      const imageList = editCarImage.filter((item) => item !== image);
      setEditCarImage(imageList);
    } catch (error) {
      console.error("Error eliminando imagen:", error);
      toast.error("Error al eliminar la imagen");
    }
  };

  const UploadImagesToServer = async () => {
    if (uploading) return; // Evitar múltiples subidas simultáneas
    
    try {
      //setUploading(true);
      //setLoader(true);
      //toast.loading('Subiendo imágenes...');

      // Si estamos en modo edición, primero procesamos las imágenes existentes
      if (mode === 'edit') {
        // Las imágenes existentes se mantienen a menos que hayan sido eliminadas
        const existingImages = editCarImage.length;
        console.log(`Manteniendo ${existingImages} imágenes existentes`);
      }

      // Subir nuevas imágenes
      const uploadPromises = selectedFileList.map(async (file) => {
        const fileName = `${Date.now()}-${file.name}`;
        const storageRef = ref(storage, `car-marketplace/${fileName}`);
        const metaData = { contentType: file.type };

        try {
          const snapshot = await uploadBytes(storageRef, file, metaData);
          const downloadUrl = await getDownloadURL(snapshot.ref);
          
          // Guardar la URL en la base de datos
          const result = await db.insert(CarImages).values({
            imageUrl: downloadUrl,
            carDetailsId: triggerUploadImages
          }).returning({ id: CarImages.id });

          return result;
        } catch (error) {
          console.error("Error al subir imagen:", error);
          throw error; // Propagar el error para que Promise.all lo capture
        }
      });

      // Esperar a que todas las imágenes se suban
      await Promise.all(uploadPromises);
      
      // Verificar que las imágenes se guardaron correctamente
      const savedImages = await db.select()
        .from(CarImages)
        .where(eq(CarImages.carDetailsId, triggerUploadImages));

      if (savedImages.length === 0) {
        throw new Error("No se encontraron imágenes guardadas");
      }

      toast.success('Imágenes subidas exitosamente');
      
      // Esperar un momento para asegurar que todo se ha procesado
      setTimeout(() => {
        setUploading(false);
        setLoader(false);
        if (onUploadComplete) {
          onUploadComplete();
        }
      }, 1000);

    } catch (error) {
      console.error("Error en el proceso de subida:", error);
      toast.error("Error al subir las imágenes");
      setUploading(false);
      setLoader(false);
    }
  };

  return (
    <section>
      <h2 className='font-medium text-xl my-3'>Upload Car Images</h2>
      <div className='grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4'>
        {mode === 'edit' &&
          editCarImage.map((image, index) => (
            <div key={index} className="relative">
              <IoMdCloseCircle
                onClick={() => onImageRemoveDB(image, index)}
                className='absolute m-2 h-7 w-8 text-lg text-black bg-white rounded-full cursor-pointer z-10' />
              <img src={image} alt="" className='w-full h-[130px] object-cover rounded-xl' />
            </div>
          ))
        }

        {selectedFileList.map((image, index) => (
          <div key={index} className="relative">
            <IoMdCloseCircle
              onClick={() => onImageRemove(image)}
              className='absolute m-2 h-7 w-8 text-lg text-black bg-white rounded-full cursor-pointer z-10' />
            <img src={URL.createObjectURL(image)} alt="" className='w-full h-[130px] object-cover rounded-xl' />
          </div>
        ))}

        <label htmlFor='upload-images' className="cursor-pointer">
          <div className='border p-10 rounded-xl border-dotted border-green-500 bg-white hover:bg-gray-50 transition-colors'>
            <h2 className='text-lg text-center'>+</h2>
          </div>
        </label>
        <input 
          onChange={onFileSelected} 
          type="file" 
          multiple 
          id='upload-images' 
          className='hidden' 
          accept="image/*"
        />
      </div>
      
      {uploading && (
        <div className="mt-4 text-center text-sm text-gray-600">
          Subiendo imágenes, por favor espere...
        </div>
      )}
    </section>
  );
}

export default UploadImages;