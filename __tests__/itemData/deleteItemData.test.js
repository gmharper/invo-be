import { describe, expect, test } from '@jest/globals';
import "jest-sorted";
import request from "supertest";

import { app } from '../../app/api.js';

describe("DELETE /api/itemData/6b16d84f7471fd01e513254f", () => {
    test("200: Delete itemData by id", () => {
        return request(app)
            .delete('/api/itemData/6b16d84f7471fd01e513254f')
            .expect(201)
            .then((res) => {
                expect(res.body.msg).toEqual("Item Data deleted successfully!");
            });
    });
});