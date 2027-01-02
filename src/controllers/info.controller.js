function info(req, res) {
  res.json({
    data: {
      fullName: 'Dana Maratova',
      group: 'SE-2533',
      variant: 7,
      resource: 'Songs',
      endpoints: [
        'GET /',
        'GET /api/songs?artist=<value>',
        'GET /api/songs/:id',
        'POST /api/songs',
        'PUT /api/songs/:id',
        'PATCH /api/songs/:id',
        'DELETE /api/songs/:id',
        'GET /api/songs/:id/comments',
        'POST /api/songs/:id/comments',
        'DELETE /api/songs/:id/comments/:commentId',
        'GET /api/songs/:id/details',
      ],
    },
  });
}

module.exports = { info };