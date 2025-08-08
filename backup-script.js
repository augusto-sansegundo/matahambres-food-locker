#!/usr/bin/env node
import { db } from './server/db.js';
import { products, locations, locationProducts, orders, orderItems, users } from './shared/schema.js';
import fs from 'fs';

async function createBackup() {
  try {
    console.log('🔄 Creando backup de la base de datos...');
    
    const backup = {
      timestamp: new Date().toISOString(),
      data: {
        products: await db.select().from(products),
        locations: await db.select().from(locations),
        locationProducts: await db.select().from(locationProducts),
        orders: await db.select().from(orders),
        orderItems: await db.select().from(orderItems),
        users: await db.select().from(users)
      }
    };

    const filename = `backup-${new Date().toISOString().split('T')[0]}_${Date.now()}.json`;
    fs.writeFileSync(filename, JSON.stringify(backup, null, 2));
    
    console.log(`✅ Backup creado: ${filename}`);
    console.log(`📊 Datos guardados:`);
    console.log(`   - Productos: ${backup.data.products.length}`);
    console.log(`   - Ubicaciones: ${backup.data.locations.length}`);
    console.log(`   - Relaciones ubicación-producto: ${backup.data.locationProducts.length}`);
    console.log(`   - Órdenes: ${backup.data.orders.length}`);
    console.log(`   - Items de órdenes: ${backup.data.orderItems.length}`);
    console.log(`   - Usuarios: ${backup.data.users.length}`);
    
  } catch (error) {
    console.error('❌ Error creando backup:', error);
  }
}

createBackup();