import express from "express";
import {
  createContent,
  getAllContent,
  updateContent,
  deleteContent,
  getStats,
} from "../controllers/contentController.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Content
 *   description: Content planning endpoints
 */

/**
 * @swagger
 * /api/content:
 *   post:
 *     summary: Create new content
 *     tags: [Content]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: "Motivational Reel"
 *               niche:
 *                 type: string
 *                 example: "Fitness"
 *               platform:
 *                 type: string
 *                 enum: ["Instagram", "YouTube", "TikTok", "Twitter", "Other"]
 *                 example: "Instagram"
 *               status:
 *                 type: string
 *                 enum: ["idea", "planned", "editing", "scheduled", "published"]
 *                 example: "planned"
 *               scheduledAt:
 *                 type: string
 *                 format: date-time
 *                 example: "2025-10-26T10:00:00Z"
 *               hashtags:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["#fitness", "#motivation"]
 *               caption:
 *                 type: string
 *                 example: "Push your limits every day!"
 *               audio:
 *                 type: string
 *                 example: "motivational.mp3"
 *               priority:
 *                 type: number
 *                 example: 2
 *               notes:
 *                 type: string
 *                 example: "Shoot in morning light"
 *     responses:
 *       201:
 *         description: Content created successfully
 */
router.post("/", createContent);

/**
 * @swagger
 * /api/content:
 *   get:
 *     summary: Get all content
 *     tags: [Content]
 *     responses:
 *       200:
 *         description: List of all content
 */
router.get("/", getAllContent);

/**
 * @swagger
 * /api/content/stats:
 *   get:
 *     summary: Get content statistics
 *     tags: [Content]
 *     responses:
 *       200:
 *         description: Returns count of content by status/platform
 */
router.get("/stats", getStats);

/**
 * @swagger
 * /api/content/{id}:
 *   put:
 *     summary: Update content by ID
 *     tags: [Content]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Content ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               niche:
 *                 type: string
 *               platform:
 *                 type: string
 *                 enum: ["Instagram", "YouTube", "TikTok", "Twitter", "Other"]
 *               status:
 *                 type: string
 *                 enum: ["idea", "planned", "editing", "scheduled", "published"]
 *               scheduledAt:
 *                 type: string
 *                 format: date-time
 *               hashtags:
 *                 type: array
 *                 items:
 *                   type: string
 *               caption:
 *                 type: string
 *               audio:
 *                 type: string
 *               priority:
 *                 type: number
 *               notes:
 *                 type: string
 *     responses:
 *       200:
 *         description: Content updated successfully
 */
router.put("/:id", updateContent);

/**
 * @swagger
 * /api/content/{id}:
 *   delete:
 *     summary: Delete content by ID
 *     tags: [Content]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Content ID
 *     responses:
 *       200:
 *         description: Content deleted successfully
 */
router.delete("/:id", deleteContent);

export default router;
