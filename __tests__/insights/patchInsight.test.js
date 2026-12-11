import { jest, describe, test, expect } from '@jest/globals';
import "jest-sorted";
import axios from "axios";
import request from "supertest";

import { ObjectId } from "mongodb";

import { app } from '../../app/api.js';

/////////////////////////////////////////
describe("PATCH /api/insights", () => {
    const patch = {
        name: "Patched insight"
    };

    test("405: does nothing", () => {
        return request(app)
            .patch(`/api/insights`)
            .send(patch)
            .expect(405)
    })
});

///////////////////////////////////////
describe("PATCH /api/insights/:insightId", () => {
    const patch = {
        name: 'Patched insight'
    };

    test("200: patches an insight by its id", () => {
        return request(app)
            .patch(`/api/insights/6b1c2f287fdc7b5824cd58f6`)
            .send(patch)
            .expect(200)
            .then((res) => {
                expect(res.body.insight.name).toEqual("Patched insight");
            });
    })
});


/////////////////////////////////////////
// BAD REQUESTS
describe("Bad request PATCH /api/insights/:insightId", () => {
    const patch = {
        name: "Patched insight"
    };

    test("400: invalid insightId", () => {
        return request(app)
            .patch('/api/insights/myinsight')
            .send(patch)
            .expect(400)
            .then((res) => {
                expect(res.body.reason).toEqual("Invalid insight ID.");
            })
    });

    const bad_patch1 = {
        _id: new ObjectId(),
        name: 'Patched insight',
        author: new ObjectId()
    };

    test("200: cannot patch certain fields", () => {
        return request(app)
            .patch('/api/insights/6b1c2f287fdc7b5824cd58f6')
            .send(bad_patch1)
            .expect(200)
            .then((res) => {
                expect(res.body.insight._id).toEqual("6b1c2f287fdc7b5824cd58f6") // unchanged
                expect(res.body.insight.name).toEqual("Patched insight")
                expect(res.body.insight.author).toEqual("6a75f003ada1ee425aa74af9") // unchanged
            })
    });
});
// can't update certain fields (_id, author, createdAt)