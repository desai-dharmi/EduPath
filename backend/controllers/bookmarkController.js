import supabase from '../config/supabase.js';

export const getBookmarks = async (req, res, next) => {
  try {
    const userId = req.user.id;
    
    // We fetch bookmarks along with simple references. In a real app with proper foreign key joins,
    // we could use Supabase's joined queries. Here we just fetch the raw bookmarks.
    const { data: bookmarks, error } = await supabase
      .from('bookmarks')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) return next(error);

    res.status(200).json({ success: true, bookmarks });
  } catch (error) {
    next(error);
  }
};

export const addBookmark = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { item_type, item_id } = req.body;

    if (!item_type || !item_id) {
      return res.status(400).json({ success: false, error: 'item_type and item_id are required' });
    }

    const { data: bookmark, error } = await supabase
      .from('bookmarks')
      .insert([{ user_id: userId, item_type, item_id }])
      .select()
      .single();

    if (error) {
       // If unique constraint violated, it might be an 'already bookmarked' error
       if (error.code === '23505') {
          return res.status(400).json({ success: false, error: 'Item already bookmarked' });
       }
       return next(error);
    }

    res.status(201).json({ success: true, bookmark });
  } catch (error) {
    next(error);
  }
};

export const removeBookmark = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { id: bookmarkId } = req.params;

    const { error } = await supabase
      .from('bookmarks')
      .delete()
      .eq('id', bookmarkId)
      .eq('user_id', userId);

    if (error) return next(error);

    res.status(200).json({ success: true, message: 'Bookmark removed successfully' });
  } catch (error) {
    next(error);
  }
};
