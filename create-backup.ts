import { db } from './server/db';
import { products, locations, locationProducts, orders, orderItems, users, userFavorites } from './shared/schema';
import fs from 'fs';
import path from 'path';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

async function createBackup() {
  try {
    console.log('🔄 Creando backup completo de la aplicación...');
    
    // 1. Crear backup de la base de datos
    console.log('📊 Exportando datos de la base de datos...');
    const backup = {
      timestamp: new Date().toISOString(),
      version: '2.0',
      data: {
        products: await db.select().from(products),
        locations: await db.select().from(locations),
        locationProducts: await db.select().from(locationProducts),
        orders: await db.select().from(orders),
        orderItems: await db.select().from(orderItems),
        users: await db.select().from(users),
        userFavorites: await db.select().from(userFavorites)
      }
    };

    const today = new Date();
    const dateStr = today.toISOString().split('T')[0].replace(/-/g, '');
    const timeStr = today.toTimeString().split(' ')[0].replace(/:/g, '');
    
    // 2. Guardar backup de la base de datos
    const dbBackupFilename = `database-backup-${dateStr}_${timeStr}.json`;
    fs.writeFileSync(dbBackupFilename, JSON.stringify(backup, null, 2));
    
    console.log(`✅ Backup de base de datos creado: ${dbBackupFilename}`);
    console.log(`📊 Datos guardados:`);
    console.log(`   - Productos: ${backup.data.products.length}`);
    console.log(`   - Ubicaciones: ${backup.data.locations.length}`);
    console.log(`   - Relaciones ubicación-producto: ${backup.data.locationProducts.length}`);
    console.log(`   - Órdenes: ${backup.data.orders.length}`);
    console.log(`   - Items de órdenes: ${backup.data.orderItems.length}`);
    console.log(`   - Usuarios: ${backup.data.users.length}`);
    console.log(`   - Favoritos: ${backup.data.userFavorites.length}`);
    
    // 3. Crear backup completo del proyecto
    console.log('📦 Creando archivo comprimido del proyecto completo...');
    const fullBackupFilename = `food-locker-backup-${dateStr}_${timeStr}.tar.gz`;
    
    // Excluir archivos innecesarios del backup
    const excludePatterns = [
      '--exclude=node_modules',
      '--exclude=dist',
      '--exclude=.git',
      '--exclude=*.log',
      '--exclude=.env*',
      '--exclude=.replit*',
      '--exclude=food-locker-backup-*.tar.gz'
    ];
    
    const tarCommand = `tar -czf ${fullBackupFilename} ${excludePatterns.join(' ')} .`;
    
    console.log('🔧 Ejecutando compresión...');
    await execAsync(tarCommand);
    
    // 4. Verificar el archivo creado
    const stats = fs.statSync(fullBackupFilename);
    const fileSizeMB = (stats.size / (1024 * 1024)).toFixed(2);
    
    console.log(`✅ Backup completo creado: ${fullBackupFilename}`);
    console.log(`📁 Tamaño del archivo: ${fileSizeMB} MB`);
    
    // 5. Limpiar backup anterior de base de datos
    if (fs.existsSync(dbBackupFilename)) {
      fs.unlinkSync(dbBackupFilename);
      console.log('🧹 Archivo temporal de base de datos limpiado');
    }
    
    console.log('🎉 ¡Backup completado exitosamente!');
    console.log(`📥 Para descargar: /api/download-backup-latest`);
    
    return fullBackupFilename;
    
  } catch (error) {
    console.error('❌ Error creando backup:', error);
    throw error;
  }
}

// Ejecutar directamente
createBackup().then(() => {
  console.log('✅ Proceso de backup finalizado');
  process.exit(0);
}).catch((error) => {
  console.error('❌ Error en el proceso de backup:', error);
  process.exit(1);
});

export { createBackup };