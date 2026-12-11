import { jest, describe, test, expect, beforeEach } from '@jest/globals';
import "jest-sorted";
import axios from "axios";
import request from "supertest";

import { app } from '../../app/api.js';

/////////////////////////////////////////
describe("DELETE /api/insights", () => {
    test("405: does nothing", async () => {
        return request(app)
            .delete(`/api/insights`)
            .expect(405)
    })
});

///////////////////////////////////////
describe("DELETE /api/insight/:insightId", () => {
    test("201: deletes an insight by its id", () => {
        return request(app)
            .delete(`/api/insights/6b1c2f287fdc7b5824cd58f6`)
            .expect(201)
            .then((res) => {
                expect(res.body.msg).toEqual("Insight deleted successfully!");
            });
    })
});