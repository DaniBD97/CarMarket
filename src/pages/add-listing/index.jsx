import React, { useEffect, useState } from 'react'
import carDetails from './../../Shared/carDetails.json'
import InputField from './components/InputField'
import DropdownField from './components/DropdownField'
import TextArea from './components/TextArea'
import { Separator } from '@/components/ui/separator'
import features from './../../Shared/features.json'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { db } from './../../../configs'
import { CarImages, CarDetails } from './../../../configs/schema'
import { eq } from 'drizzle-orm'
import IconField from './components/IconField'
import UploadImages from './components/UploadImages'
import { FiLoader } from "react-icons/fi";

import { useNavigate, useSearchParams } from 'react-router-dom'
import { useUser } from '@clerk/clerk-react'

import { toast } from 'sonner'
import moment from 'moment'
import Service from '@/Shared/Service'



const AddListing = () => {

  const [formData, setFormData] = useState([]);
  const [featuresData, setFeaturesData] = useState([]);
  const [imagesData, setImagesData] = useState([]);
  const [triggerUploadImages, setTriggerUploadImages] = useState();
  const [searchParams] = useSearchParams();
  const [loader, setLoader] = useState(false);
  const [carInfo, setCarInfo] = useState([])
  const navigate = useNavigate();
  const { user } = useUser();

  const mode = searchParams.get('mode');
  const recordId = searchParams.get('id');

  useEffect(() => {

    if (mode == 'edit') {
      GetListingDetail();
    }


  }, []);

  const GetListingDetail = async () => {
    const result = await db.select().from(CarDetails)
      .innerJoin(CarImages, eq(CarDetails.id, CarImages.carDetailsId))
      .where(eq(CarDetails.id, recordId));

    const resp = Service.FormatResult(result);

    setCarInfo(resp[0]);
    setFeaturesData(resp[0].features);



    console.log(imagesData);

    console.log(resp);


  }


  const handleInputChange = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }))

    console.log(formData);

  }

  const handleFeatureChange = (name, value) => {

    setFeaturesData((prevData) => ({
      ...prevData,
      [name]: value
    }))

  }


  // const handleSubmit = async (e) => {
  //   setLoader(true)
  //   e.preventDefault();
  //   toast('Please Wait...')
  //   if (mode == 'edit') {
  //     const result = await db.update(CarListing).set({
  //       ...formData,
  //       features: featuresData,
  //       createBy: user?.primaryEmailAddress?.emailAddress,
  //       postedOn: moment().format('DD/MM/YYYY')
  //     }).where(eq(CarListing.id, recordId)).returning({ id: CarListing.id });

  //     console.log(result);

  //     navigate('/profile')
  //     setTriggerUploadImages(result[0]?.id);
  //     toast('successful update')
  //     setLoader(false);


  //   }

  //   try {
  //     // Verificar si el VIN ya existe en la base de datos
  //     const existingVehicles = await db
  //       .select()
  //       .from(CarListing)
  //       .where(eq(CarListing.vin, formData.vin)); // Usa el operador eq para la condición

  //     if (existingVehicles.length > 0) {
  //       console.log("Este VIN ya está registrado.");
  //       return; // No insertes si el VIN ya existe
  //     }

  //     // Si no existe, inserta el nuevo vehículo
  //     const result = await db.insert(CarListing).values(
  //       {
  //         ...formData,
  //         features: featuresData,
  //         createBy: user?.primaryEmailAddress?.emailAddress,
  //         postedOn: moment().format('DD/MM/YYYY')

  //       }).returning({ id: CarListing.id });

  //     if (result) {
  //       setTriggerUploadImages(result[0]?.id);
  //       console.log("Data Saved");
  //       toast('Saved')
  //       setLoader(false);
  //     }

  //   } catch (error) {
  //     console.log("Error", error);
  //   }
  // };


  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoader(true);
    //toast('Please Wait...');

    try {
      if (mode === 'edit') {
        // Actualización en modo de edición
        const result = await db.update(CarDetails).set({
          ...formData,
          features: featuresData,
          createBy: user?.primaryEmailAddress?.emailAddress,
          
          postedOn: moment().format('DD/MM/YYYY')
        }).where(eq(CarDetails.id, recordId)).returning({ id: CarDetails.id });

        if (result) {

          setTriggerUploadImages(result[0]?.id);

          toast('Successful update');
          // No redirigir inmediatamente, esperar a que se suban las imágenes
        }
      } else {
        // Verificación de VIN en modo de creación
        const existingVehicles = await db
          .select()
          .from(CarDetails)
          .where(eq(CarDetails.vin, formData.vin));

        if (existingVehicles.length > 0) {
          toast('This VIN is already registered.');
          setLoader(false);
          return;
        }

        // Inserción de un nuevo registro
        const result = await db.insert(CarDetails).values({
          ...formData,
          features: featuresData,
          createBy: user?.primaryEmailAddress?.emailAddress,
          userName: user?.fullName,
          userImageUrl: user?.imageUrl,
          postedOn: moment().format('DD/MM/YYYY')
        }).returning({ id: CarDetails.id });

        if (result) {


          setTriggerUploadImages(result[0]?.id);

          // No redirigir inmediatamente, esperar a que se suban las imágenes
        }
      }
    } catch (error) {
      console.error("Error", error);
      toast('An error occurred');
    } finally {
      // No detener el loader aquí, se detendrá después de subir las imágenes
    }
  };

  // Agregar un useEffect para manejar la redirección después de subir las imágenes
  useEffect(() => {
    if (!triggerUploadImages) {
      return;
    }

    const timer = setTimeout(() => {
      setLoader(false);
      navigate('/profile');
      toast('Exito');
    }, 1000); // Espera 2 segundos después de que triggerUploadImages cambie

    return () => clearTimeout(timer);
  }, [triggerUploadImages]);



  return (
    <section>
      <article className='px-10 md:px-20 my-10'>
        <h1 className='font-bold text-4xl'>Add New Listing</h1>

        <form className='p-10 border rounded-xl mt-10' >
          {/* Car Details */}
          <section>
            <h1 className='font-medium text-xl mb-6'>Car Details</h1>

            <article>
              {carDetails.carDetails.map((item, index) => (
                <section key={index}>
                  <label className={`text-sm flex gap-2 items-center mb-1`}>
                    <IconField icon={item?.icon} />
                    {item?.label}{item.required && <span className='text-red-500'>*</span>}</label>
                  {item.fieldType == 'text' || item.fieldType == 'number' ?
                    <InputField item={item} handleInputChange={handleInputChange} carInfo={carInfo} />
                    : item.fieldType == 'dropdown' ? <DropdownField item={item} handleInputChange={handleInputChange} carInfo={carInfo} />
                      : item.fieldType == 'textarea' ? <TextArea item={item} handleInputChange={handleInputChange} carInfo={carInfo} />
                        : null}

                </section>
              ))}
            </article>

          </section>
          <Separator className="my-6" />

          {/* Features List */}
          <article>
            <h1 className='font-bold text-xl my-6'>Features List</h1>
            <section className='grid grid-cols-2 md:grid-cols-3 gap-2'>
              {
                features.features.map((item, index) => (
                  <article key={index} className='flex gap-2 items-center'>
                    <Checkbox checked={featuresData?.[item.name]} onCheckedChange={(value) => handleFeatureChange(item.name, value)
                    } /> <span>{item.label}</span>
                  </article>
                ))
              }

            </section>


          </article>

          {/* Car Images */}
          <Separator />
          <UploadImages
            carInfo={carInfo}
            mode={mode}
            triggerUploadImages={triggerUploadImages}
            onUploadComplete={() => {
              toast.success('¡Proceso completado!');
              navigate('/profile');
            }}
            setLoader={(v) => { setLoader(v) }}
          />

          <section className='mt-10 flex justify-end'>
            <Button disabled={loader} type='submit' onClick={(e) => handleSubmit(e)}>
              {!loader ? 'Submit' : <FiLoader className='animate-spin text-xl' />
              }


            </Button>

          </section>
        </form>
      </article>


    </section>
  )
}

export default AddListing