// MODELS
import { 
    getInsightsService, 
    getInsightService, 
    postInsightService, 
    patchInsightService, 
    deleteInsightService 
} from "../service/index.js";

import { AppError } from "../schema/AppError.js";

export async function getInsightsController(req, res, next) {
    const query = req.query;

    return getInsightsService(query)
        .then((response) => {
            if (!response || !response.insights) return res.status(404);

            const { total, totalPages, insights } = response;

            return res.status(200).json({
                total, totalPages,
                insights
            });
        })
        .catch((err) => {
            if (err instanceof AppError) {
                return res.status(err.status).json({
                    reason: err.reason,
                    details: err.details
                });
            };

            next(err);
        });
};

export async function getInsightController(req, res, next) {
    const { insightId } = req.params;

    return getInsightService(insightId)
        .then((insight) => {
            if (!insight) return res.status(404);

            return res.status(200).json({ insight });
        })
        .catch((err) => {
            if (err instanceof AppError) {
                return res.status(err.status).json({
                    reason: err.reason,
                    details: err.details
                });
            };

            next(err);
        });
};

export async function postInsightController(req, res, next) {
    const insight = req.body;

    return postInsightService(insight)
        .then((insight) => {
            if (!insight) return res.status(404);

            return res.status(201).json({
                msg: "Insight posted successfully!",
                insight
            });
        })
        .catch((err) => {
            if (err instanceof AppError) {
                return res.status(err.status).json({
                    reason: err.reason,
                    details: err.details
                });
            };

            next(err);
        });
};

export async function patchInsightController(req, res, next) {
    const { insightId } = req.params;
    const patch = req.body;

    return patchInsightService(insightId, patch)
        .then((insight) => {
            if (!insight) return res.status(404);

            return res.status(200).json({
                msg: "Insight patched successfully!",
                insight
            });
        })
        .catch((err) => {
            if (err instanceof AppError) {
                return res.status(err.status).json({
                    reason: err.reason,
                    details: err.details
                });
            };

            next(err);
        });
};

export async function deleteInsightController(req, res, next) {
    const { insightId } = req.params;

    return deleteInsightService(insightId)
        .then((insight) => {
            if (!insight) return res.status(404);

            return res.status(201).json({
                msg: "Insight deleted successfully!",
                insight
            });
        })
        .catch((err) => {
            if (err instanceof AppError) {
                return res.status(err.status).json({
                    reason: err.reason,
                    details: err.details
                });
            };

            next(err);
        });
};