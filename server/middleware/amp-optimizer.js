import AmpOptimizer from '@ampproject/toolbox-optimizer';

const ampOptimizer = AmpOptimizer.create();

export default async function (req, res, next) {
  console.log(res);
  if (req.headers.accept && req.headers.accept.includes('text/html')) {
    const originalSend = res.send;

    res.send = async function (body) {
      if (typeof body === 'string') {
        try {
          const optimizedHtml = await ampOptimizer.transformHtml(body);
          return originalSend.call(this, optimizedHtml);
        } catch (error) {
          console.error('AMP Optimizer Error:', error);
        }
      }
      return originalSend.call(this, body);
    };
  }

  next();
}
