import supabase from '../config/supabase.js';

export const signup = async (req, res, next) => {
  try {
    const { email, password, fullName, grade } = req.body;
    
    // 1. Sign up user in Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (authError) return next(authError);

    const user = authData.user;

    // 2. Create user profile in 'profiles' table (if user was created)
    if (user) {
      const { error: profileError } = await supabase
        .from('profiles')
        .insert([
          { id: user.id, full_name: fullName, grade: grade }
        ]);
        
      if (profileError) console.error("Error creating profile:", profileError);
    }

    res.status(201).json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: fullName,
        grade: grade
      },
      token: authData.session?.access_token || null
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return res.status(401).json({ success: false, error: error.message });
    }

    // Fetch user profile
    const { data: profile } = await supabase
      .from('profiles')
      .select('full_name, grade')
      .eq('id', data.user.id)
      .single();

    res.status(200).json({
      success: true,
      user: {
        id: data.user.id,
        email: data.user.email,
        name: profile?.full_name,
        grade: profile?.grade,
      },
      token: data.session.access_token
    });
  } catch (error) {
    next(error);
  }
};

export const resetPassword = async (req, res, next) => {
  try {
    const { email } = req.body;

    const { error } = await supabase.auth.resetPasswordForEmail(email);

    if (error) return next(error);

    res.status(200).json({
      success: true,
      message: 'Password reset email sent (if email exists).'
    });
  } catch (error) {
    next(error);
  }
};

export const logout = async (req, res, next) => {
  try {
    const { error } = await supabase.auth.signOut();
    
    if (error) return next(error);

    res.status(200).json({
      success: true,
      message: 'Logged out successfully'
    });
  } catch (error) {
    next(error);
  }
};
