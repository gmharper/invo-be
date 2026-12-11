import { jest, describe, test, expect, beforeAll, beforeEach, afterAll } from '@jest/globals';
import "jest-sorted";
import axios from "axios";
import request from "supertest";

import { app } from '../../app/api.js';

/////////////////////////////////////////
describe("GET /api/insights", () => {
    test("200: returns the insights", () => {
        return request(app)
            .get(`/api/insights`)
            .expect(200)
            .then((res) => {
                const insights = res.body.insights;

                expect(insights.length).toEqual(4);

                insights.forEach((insight) => {
                    expect(insight).toEqual(
                        expect.objectContaining({
                            _id: expect.any(String),
                            name: expect.any(String),
                            description: expect.any(String),
                            author: expect.any(String),
                            createdAt: expect.any(String),
                            updatedAt: expect.any(String)
                        })
                    );
                });
            })
    })
});

///////////////////////////////////////
describe("GET /api/insights", () => {
    test("200: Returns only a number of insights defined by limit query", () => {
        return request(app)
            .get('/api/insights?limit=16')
            .expect(200)
            .then((res) => {
                expect(res.body.insights.length).toEqual(4)
            })
    })
});

//////////////////////////////////////
// gmharper
describe("GET /api/insights?author=6a75f003ada1ee425aa74af9", () => {
    test("200: Returns insights by author", () => {
        return request(app)
            .get('/api/insights?author=6a75f003ada1ee425aa74af9')
            .expect(200)
            .then((res) => {
                //expect(res.body.insights.length).toEqual(108)
            })
    })
})


///////////////////////////////////////
describe("GET /api/insights/:insightId", () => {
    test("200: returns an insight by its id", () => {
        return request(app)
            .get(`/api/insights/6b1c2f287fdc7b5824cd58f6`)
            .expect(200)
            .then((res) => {
                expect(res.body.insight.name).toEqual("Test Insight 1")
            });
    })
});


/////////////////////////////////
// BAD REQUESTS
describe("Bad request GET /api/insights?sort=banana", () => {
    test("400: invalid sort query", () => {
        return request(app)
            .get('/api/insights?sort=banana')
            .expect(400)
            .then((res) => {
                expect(res.body.reason).toEqual("Invalid sort query.")
            })
    })
})

describe("GET /api/insights/:insightId", () => {
    test("400: invalid insight ID", () => {
        return request(app)
            .get(`/api/insights/myinsight`)
            .expect(400)
            .then((res) => {
                expect(res.body.reason).toEqual("Invalid insight ID.")
            })
    });

    test("404: insight Id that does not exist", () => {
        return request(app)
            .get('/api/insights/1a75fc21d8295be39ee90433')
            .expect(404)
    });
});