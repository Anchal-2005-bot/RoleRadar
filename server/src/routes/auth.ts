import { Router, Request, Response } from 'express';

const router = Router();

// In a real app we'd attach a Firebase verification middleware here,
// but for the sake of the skeleton, we mock the history endpoint.

router.get('/history/:userId', async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    
    // Stub history representing previous queries
    const mockHistory = [
      { id: '1', date: new Date().toISOString(), role: 'Frontend Engineer', atsScore: 85, matchScore: 92, status: 'Completed' },
      { id: '2', date: new Date(Date.now() - 86400000).toISOString(), role: 'React Developer', atsScore: 78, matchScore: 80, status: 'Completed' }
    ];
    
    res.json({ history: mockHistory });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to access user orbital history.' });
  }
});

export default router;
