-- Insert 8 dummy jobs for demo
INSERT INTO jobs (title, company, location, description, skills, link, job_type, is_remote, source, status, posted_at, published_at) VALUES
('Senior Frontend Engineer', 'Zeta', 'Bangalore', 'Looking for a creative coding enthusiast to build amazing user experiences. You will be the driving force behind our digital dreams. Work on cutting-edge banking tech that serves millions.', ARRAY['react', 'typescript', 'javascript', 'html', 'css'], 'https://jobs.lever.co/zeta/example', 'full_time', true, 'lever', 'published', NOW(), NOW()),

('Frontend Software Engineer', 'Postman', 'Bangalore / Remote', 'Join our Growth Engineering team to build features that help millions of developers worldwide. Work on high-impact projects that drive user acquisition and engagement.', ARRAY['react', 'javascript', 'nodejs', 'html', 'css'], 'https://postman.com/jobs/example', 'full_time', true, 'greenhouse', 'published', NOW(), NOW()),

('React Developer', 'Razorpay', 'Bangalore', 'We are looking for a React Developer to join our product team. Build and maintain frontend applications that serve millions of users daily. Strong focus on performance and security.', ARRAY['react', 'typescript', 'redux', 'javascript', 'css'], 'https://razorpay.com/jobs/example', 'full_time', false, 'custom', 'published', NOW(), NOW()),

('Senior UI Engineer', 'CRED', 'Bangalore', 'Join CRED to build beautiful, high-performance user interfaces. Work on products that millions of Indians use daily. Focus on animations and pixel-perfect implementation.', ARRAY['react', 'javascript', 'css', 'animation', 'typescript'], 'https://cred.club/jobs/example', 'full_time', false, 'custom', 'published', NOW(), NOW()),

('Frontend Developer', 'Zerodha', 'Bangalore', 'Work on Kite, India''s largest stock trading platform. Build features that help millions of Indians invest in the stock market. Strong JavaScript and performance optimization skills needed.', ARRAY['javascript', 'react', 'html', 'css', 'web-security'], 'https://zerodha.com/jobs/example', 'full_time', false, 'custom', 'published', NOW(), NOW()),

('Staff Frontend Engineer', 'Swiggy', 'Bangalore / Hyderabad', 'Lead frontend architecture for Swiggy''s consumer app. Scale systems that serve millions of orders daily. Mentor team members and drive engineering excellence.', ARRAY['react', 'javascript', 'typescript', 'system-design', 'leadership'], 'https://swiggy.com/jobs/example', 'full_time', false, 'custom', 'published', NOW(), NOW()),

('Vue.js Developer', 'Freshworks', 'Chennai', 'Join our product team working on customer engagement tools. Build Vue.js applications that help businesses communicate better with their customers.', ARRAY['vue', 'javascript', 'typescript', 'html', 'css'], 'https://freshworks.com/jobs/example', 'full_time', false, 'custom', 'published', NOW(), NOW()),

('Frontend Engineer - Angular', 'Oracle', 'Hyderabad', 'Work on enterprise-level applications using Angular. Build scalable solutions for global clients. Strong TypeScript and RxJS experience required.', ARRAY['angular', 'typescript', 'rxjs', 'javascript', 'css'], 'https://oracle.com/jobs/example', 'full_time', false, 'custom', 'published', NOW(), NOW()),

('Senior React Developer', 'Microsoft', 'Hyderabad / Remote', 'Join our team building the next generation of web applications. Work on products used by millions worldwide. Focus on accessibility and performance.', ARRAY['react', 'typescript', 'javascript', 'accessibility', 'performance'], 'https://microsoft.com/jobs/example', 'full_time', true, 'custom', 'published', NOW(), NOW()),

('UI/UX Frontend Developer', 'Adobe', 'Bangalore', 'Create beautiful user interfaces for creative tools. Work closely with designers to implement pixel-perfect designs. Animation and interaction design skills preferred.', ARRAY['react', 'javascript', 'css', 'animation', 'figma'], 'https://adobe.com/jobs/example', 'full_time', false, 'custom', 'published', NOW(), NOW()),

('Frontend Architect', 'Flipkart', 'Bangalore', 'Lead the frontend architecture for India''s largest e-commerce platform. Make technical decisions that impact millions of users. System design and mentoring skills essential.', ARRAY['react', 'javascript', 'typescript', 'system-design', 'architecture'], 'https://flipkart.com/jobs/example', 'full_time', false, 'custom', 'published', NOW(), NOW()),

('JavaScript Developer', 'BrowserStack', 'Mumbai / Remote', 'Build tools that help developers test their applications across thousands of browsers and devices. Pure JavaScript focus with modern ES6+ features.', ARRAY['javascript', 'nodejs', 'html', 'css', 'testing'], 'https://browserstack.com/jobs/example', 'full_time', true, 'greenhouse', 'published', NOW(), NOW());

-- Verify insertion
SELECT 'Total jobs: ' || COUNT(*)::text as status FROM jobs;