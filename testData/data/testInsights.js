import { insightIds, userIds } from "./ids.js";
import { defaultInsightPanel } from "../../app/schema/insight.schema.js";

export const testInsights = [
    {
        _id: insightIds['test_insight_1'],
        name: 'Test Insight 1',
        description: null,
        view: 0,
        panels: [{ ...defaultInsightPanel },{ ...defaultInsightPanel },{ ...defaultInsightPanel },{ ...defaultInsightPanel }],
        author: userIds['gmharper'],
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: insightIds['test_insight_2'],
        name: 'Test Insight 2',
        description: null,
        view: 1,
        panels: [{ ...defaultInsightPanel },{ ...defaultInsightPanel },{ ...defaultInsightPanel },{ ...defaultInsightPanel }],
        author: userIds['gmharper'],
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: insightIds['test_insight_3'],
        name: 'Test Insight 3',
        description: null,
        view: 1,
        panels: [{ ...defaultInsightPanel },{ ...defaultInsightPanel },{ ...defaultInsightPanel },{ ...defaultInsightPanel }],
        author: userIds['gmharper'],
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: insightIds['test_insight_4'],
        name: 'Test Insight 4',
        description: null,
        view: 0,
        panels: [{ ...defaultInsightPanel },{ ...defaultInsightPanel },{ ...defaultInsightPanel },{ ...defaultInsightPanel }],
        author: userIds['gmharper'],
        createdAt: new Date(),
        updatedAt: new Date()
    }
];