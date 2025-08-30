import { integer, json, pgEnum, pgTable, serial, uniqueIndex, varchar } from 'drizzle-orm/pg-core';



export const CarDetails = pgTable('carDetails', {
    id:serial('id').primaryKey(),
    brand:varchar('brand').notNull(),
    carName:varchar('CarName').notNull(),
    model:varchar('model').notNull(), 
    vin:varchar('vin').notNull(),
    year:varchar('year').notNull(),
    tagline:varchar('tagline'),
    originalPrice:varchar('originalPrice'),
    sellingPrice:varchar('sellingPrice'),
    offerType:varchar('offerType'),
    category:varchar('category'),
    condition:varchar('condition'),
    tractionType:varchar('tractionType').notNull(),
    transmission:varchar('transmission').notNull(),
    fuelType:varchar('fuelType').notNull(),
    mileage:varchar('mileage').notNull(),
    engineSize:varchar('engineSize'),
    cylinder:varchar('cylinder'),
    color:varchar('color').notNull(),
    door:varchar('door').notNull(),
    description:varchar('description').notNull(),
    features:json('features'),
    createBy:varchar('createdBy').notNull(),
    postedOn:varchar('postedOn'),
    userName:varchar('userName').notNull().default('DaniDev'),
    userImageUrl:varchar('userImageUrl').default('https://images.pexels.com/photos/16753315/pexels-photo-16753315/free-photo-of-retrato-deportes-de-motor-nino-chico.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'),
    clickCount: integer('clickCount').default(0) // Añadimos el contador de clics
    

})

export const CarImages = pgTable('carImages', {
    id:serial('id').primaryKey(),
    imageUrl:varchar('imageUrl').notNull(),
    carDetailsId:integer('carDetailsId').notNull().references(() => CarDetails.id)
})

