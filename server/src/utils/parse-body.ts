const parseBody = (ctx: any) => {
  if (ctx.is('multipart')) {
    return {
      data: JSON.parse(ctx.request.body.data || '{}'),
      files: ctx.request.files,
    };
  }

  const { data, files } = ctx.request.body || {};

  return { data, files };
};

export default parseBody;
