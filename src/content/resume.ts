export interface ResumeGroup {
    /** Leave out when the job has only one list. */
    name?: string;
    tools?: string;
    points: string[];
}

/** Resume text. Roles and dates come from en.ts. */
export const resume: {
    summary: string;
    work: Record<string, { about: string; groups: ResumeGroup[] }>;
    thesis: string;
} = {
    summary:
        "Software Engineer with 4+ years of experience developing cloud, healthcare and logistics systems. Skilled in building APIs, background services and admin tools with Python and TypeScript, and web applications with React. Currently developing and maintaining an OpenStack-based cloud platform.",
    work: {
        nipa: {
            about: "Thai cloud provider. Working in a team across compute, storage, network, database, identity and billing.",
            groups: [
                {
                    name: "Admin management system",
                    tools: "Python, Flask, FastAPI, Celery, ClickHouse, OpenSearch, RabbitMQ",
                    points: [
                        "Developed admin pages and APIs for managing servers, storage, networks and databases.",
                        "Implemented live server migration with OpenStack Mistral and RabbitMQ, including progress updates.",
                        "Developed a request and approval system with permissions for each action.",
                        "Automated data collection from OpenStack into ClickHouse, with Prometheus and Grafana monitoring.",
                        "Added two-factor login, improved staff permissions, and built an activity log API with OpenSearch.",
                    ],
                },
                {
                    name: "IPsec VPN Gateway",
                    tools: "TypeScript, Node.js, React, PostgreSQL, RabbitMQ, Redis",
                    points: [
                        "Designed and developed a VPN service that connects office networks to the cloud.",
                        "Automated firewall setup, status checks and password rotation.",
                        "Added automatic routes, and recovery when creating or deleting a gateway fails.",
                    ],
                },
                {
                    name: "NAT Gateway",
                    tools: "TypeScript, Bun, Elysia, PostgreSQL, Redis, BullMQ, React",
                    points: [
                        "Designed the service and developed most of the API that gives private servers internet access.",
                        "Implemented background jobs to create, delete, suspend and resume gateways, with restart recovery.",
                        "Designed a policy-based permission system, and added quotas and gateway sharing between projects.",
                    ],
                },
                {
                    name: "Security Groups and template service",
                    tools: "TypeScript, Node.js, React, OpenStack",
                    points: [
                        "Built a Kubernetes-style CRD operator that keeps security groups in their desired state.",
                        "Developed a large part of the security group API and the template API.",
                    ],
                },
            ],
        },
        virtualmed: {
            about: "Online health platform built with Python, Django, Celery and MySQL.",
            groups: [
                {
                    points: [
                        "Developed promotions, coupons, gifts and a membership program for the online store.",
                        "Implemented Emori for users to record emotions and for teachers to assess students' mental health.",
                        "Integrated LINE messages, Twilio chat and Algolia search, and added PDPA consent.",
                    ],
                },
            ],
        },
        "know-raise": {
            about: "Software company. Worked on a logistics system built with Python and Django.",
            groups: [
                {
                    points: [
                        "Designed and implemented an admin management system with user roles and group permissions.",
                        "Created a logistics dashboard with PDF and Excel export.",
                    ],
                },
            ],
        },
    },
    thesis: "Thesis: a web system to record and search the path of chinaware (Django, MySQL). Built the back end.",
};
