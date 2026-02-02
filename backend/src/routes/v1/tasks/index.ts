import { Router } from 'express';
import { taskController } from '../../../controllers/taskController';
import { authMiddleware, optionalAuthMiddleware } from '../../../middlewares/authMiddleware';
import { validateCreateTask, validateUpdateTask } from '../../../middlewares/validateMiddleware';
import { checkTaskOwnership } from '../../../middlewares/taskMiddleware';

const router = Router();

/**
 * @swagger
 * /api/v1/tasks:
 *   get:
 *     tags: [Tasks]
 *     summary: List tasks
 *     description: |
 *       Get tasks based on authentication and visibility filter:
 *       - **Not authenticated**: Only PUBLIC tasks are returned
 *       - **Authenticated + visibility=public**: Only PUBLIC tasks
 *       - **Authenticated + visibility=private**: Only user's own tasks
 *       - **Authenticated + visibility=all or no filter**: User's own tasks + PUBLIC tasks from others
 *     security:
 *       - bearerAuth: []
 *       - {}
 *     parameters:
 *       - in: query
 *         name: visibility
 *         schema:
 *           type: string
 *           enum: [public, private, all]
 *         description: |
 *           Filter by visibility:
 *           - `public`: Only public tasks
 *           - `private`: Only your own tasks (requires auth)
 *           - `all`: Your tasks + public tasks (requires auth, default when authenticated)
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [PENDING, IN_PROGRESS, COMPLETED]
 *         description: Filter by task status
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number for pagination
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *           maximum: 100
 *         description: Items per page (max 100)
 *     responses:
 *       200:
 *         description: List of tasks
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *                   properties:
 *                     tasks:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Task'
 */
router.get('/', optionalAuthMiddleware, taskController.getAll);

/**
 * @swagger
 * /api/v1/tasks/{id}:
 *   get:
 *     tags: [Tasks]
 *     summary: Get task by ID
 *     description: Retrieve a task by its ID. Must be owner or task must be public.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Task UUID
 *     responses:
 *       200:
 *         description: Task details
 *       404:
 *         description: Task not found
 */
router.get('/:id', authMiddleware, taskController.getById);

/**
 * @swagger
 * /api/v1/tasks:
 *   post:
 *     tags: [Tasks]
 *     summary: Create a new task
 *     description: Create a new task for the authenticated user
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *             properties:
 *               title:
 *                 type: string
 *                 description: Task title
 *                 example: My new task
 *               description:
 *                 type: string
 *                 description: Task description (optional)
 *                 example: This is what I need to do
 *               status:
 *                 type: string
 *                 enum: [PENDING, IN_PROGRESS, COMPLETED]
 *                 default: PENDING
 *                 description: Task status
 *               visibility:
 *                 type: string
 *                 enum: [PRIVATE, PUBLIC]
 *                 default: PRIVATE
 *                 description: Task visibility
 *     responses:
 *       201:
 *         description: Task created successfully
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Unauthorized
 */
router.post('/', authMiddleware, validateCreateTask, taskController.create);

/**
 * @swagger
 * /api/v1/tasks/{id}:
 *   put:
 *     tags: [Tasks]
 *     summary: Update a task
 *     description: Update an existing task. Must be the owner.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Task UUID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [PENDING, IN_PROGRESS, COMPLETED]
 *               visibility:
 *                 type: string
 *                 enum: [PRIVATE, PUBLIC]
 *     responses:
 *       200:
 *         description: Task updated successfully
 *       404:
 *         description: Task not found
 *       401:
 *         description: Unauthorized
 */
router.put('/:id', authMiddleware, checkTaskOwnership, validateUpdateTask, taskController.update);

/**
 * @swagger
 * /api/v1/tasks/{id}:
 *   delete:
 *     tags: [Tasks]
 *     summary: Delete a task
 *     description: Delete an existing task. Must be the owner.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Task UUID
 *     responses:
 *       200:
 *         description: Task deleted successfully
 *       404:
 *         description: Task not found
 *       401:
 *         description: Unauthorized
 */
router.delete('/:id', authMiddleware, checkTaskOwnership, taskController.delete);

export default router;
