import { describe, test } from '@jest/globals';
import "jest-sorted";
import request from "supertest";

import { app } from '../../app/api.js';

describe("GET /api/itemData/6b16d84f7471fd01e513254f", () => {
    test("200: Get itemData by id", () => {
        return request(app)
            .get('/api/itemData/6b16d84f7471fd01e513254f')
            .expect(200)
            .then((res) => {
                const itemData = res.body.itemData;
            })
    })
});