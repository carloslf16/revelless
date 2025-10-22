import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import multer from 'multer';
import fs from 'fs';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configurar uploads
const uploadsDir = join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + '.' + file.originalname.split('.').pop());
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /pdf|jpg|jpeg|png/;
    const extname = allowedTypes.test(file.originalname.toLowerCase().split('.').pop());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (extname && mimetype) {
      return cb(null, true);
    } else {
      cb(new Error('Solo se permiten archivos PDF, JPG y PNG'));
    }
  }
});

// Configurar SMTP (opcional)
const smtpPort = parseInt(process.env.SMTP_PORT || "587");
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: smtpPort,
  secure: smtpPort === 465,
  auth: process.env.SMTP_USER && process.env.SMTP_PASS ? {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  } : undefined,
});

// API Endpoint para recibir formularios
app.post('/api/lead/irph', upload.single('file'), async (req, res) => {
  try {
    const { name, phone, email, mortgageYear, indexType, rgpdConsent } = req.body;
    
    // Validación básica
    if (!name || !phone || !email || rgpdConsent !== 'true') {
      return res.status(400).json({
        success: false,
        message: 'Por favor completa todos los campos obligatorios y acepta la política de privacidad'
      });
    }
    
    // Crear objeto de lead
    const lead = {
      name,
      phone,
      email,
      mortgageYear: mortgageYear || 'No especificado',
      indexType: indexType || 'No especificado',
      fileName: req.file?.originalname || 'No adjuntado',
      filePath: req.file?.path || null,
      createdAt: new Date().toISOString()
    };
    
    console.log('Nueva solicitud IRPH recibida:', lead);
    
    // Intentar enviar email si está configurado
    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      try {
        const emailBody = `Nueva solicitud de valoración IRPH

Datos del cliente:
- Nombre: ${lead.name}
- Teléfono: ${lead.phone}
- Email: ${lead.email}
- Año firma hipoteca: ${lead.mortgageYear}
- Tipo de índice: ${lead.indexType}
- Archivo adjunto: ${lead.fileName}

Fecha de solicitud: ${new Date().toLocaleString('es-ES')}

---
Este es un mensaje automático del formulario de captación IRPH.`;

        await transporter.sendMail({
          from: process.env.SMTP_USER,
          to: "administracion@revellesabogados.es",
          subject: `Nueva solicitud IRPH - ${lead.name}`,
          text: emailBody,
        });
        console.log('Email enviado correctamente');
      } catch (emailError) {
        console.error('Error al enviar email:', emailError);
      }
    }
    
    res.json({
      success: true,
      message: 'Solicitud recibida correctamente',
      leadId: Date.now().toString()
    });
    
  } catch (error) {
    console.error('Error procesando solicitud:', error);
    res.status(500).json({
      success: false,
      message: 'Error al procesar la solicitud'
    });
  }
});

// Servir archivos estáticos desde la carpeta public
app.use(express.static(join(__dirname, 'public')));

// Ruta catch-all para SPA
app.get('*', (req, res) => {
  res.sendFile(join(__dirname, 'public', 'index.html'));
});

// Iniciar servidor
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Servidor estático corriendo en puerto ${PORT}`);
  console.log(`📁 Sirviendo archivos desde: ${join(__dirname, 'public')}`);
  console.log(`🌐 Accede en: http://localhost:${PORT}`);
});
