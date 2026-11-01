const headers=[{key:"X-Frame-Options",value:"DENY"},{key:"X-Content-Type-Options",value:"nosniff"},{key:"Referrer-Policy",value:"strict-origin-when-cross-origin"},{key:"Strict-Transport-Security",value:"max-age=63072000; includeSubDomains"}];
export default {images:{remotePatterns:[{protocol:"https",hostname:"res.cloudinary.com"}]},async headers(){return [{source:"/(.*)",headers}]}};
