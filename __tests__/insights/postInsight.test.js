import { jest, describe, test, expect } from '@jest/globals';
import "jest-sorted";
import axios from "axios";
import request from "supertest";

import { ObjectId } from "mongodb";

import { app } from '../../app/api.js';

/////////////////////////////////////////
describe("POST /api/insights", () => {
    const insight = {
        _id: new ObjectId(),
        name: "New Insight",
        author: new ObjectId(),
        createdAt: Date.now(),
        updatedAt: Date.now()
    };

    test("200: posts a new insight", () => {
        return request(app)
            .post(`/api/insights`)
            .send(insight)
            .expect(201)
            .then((res) => {
                expect(res.body.insight.name).toEqual("New Insight")
            })
    })
});

///////////////////////////////////////
describe("POST /api/insights/:insightId", () => {
    test("405: does nothing", () => {
        return request(app)
            .post(`/api/insights/xxxxx`)
            .expect(405)
    })
});


// bad requests
// posting item without required fields: _id, author, createdAt, updatedAt