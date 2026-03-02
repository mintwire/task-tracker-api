import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import authRoutes from './routes/auth.routes.js';
import taskRoutes from './routes/task.routes.js';
import teamRoutes from './routes/team.routes.js';
import commentRoutes from './routes/comment.routes.js';
import attachmentRoutes from './routes/attachment.routes.js';

const app = express();
    
// Middleware
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/teams", teamRoutes);
app.use("/api/tasks/:taskId/comments", commentRoutes);
app.use("/api/tasks/:taskId/attachments", attachmentRoutes);

app.use((err, req, res, next) => {
  const status = err.status || 500
  res.status(status).json({
    message: err.message || "Server Error"
  })
})

//health check route
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok' });
});

export default app;
